/**
 * @fileOverview Methods for Products
 *
 *
 * @module Product
 */

import { Database } from './Database';
import { EventService } from './EventService';
import { GenerateId } from '../utils/IdGenerator';
import { ExtractChangedFields } from './Event';
import {
  Product as ProductType,
  ProductDeleted,
  QueryOperators,
} from '@zoneless/shared-types';
import { IdOf, MergeMetadata, ValidateUpdate } from './Util';
import {
  CreateProductSchema,
  CreateProductInput,
  UpdateProductSchema,
  UpdateProductInput,
  ListProductsFiltersInput,
} from '@zoneless/shared-schemas';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { GetAppConfig } from './AppConfig';
import type { PriceModule } from './Price';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { OwnedByPlatform } from './PlatformAccess';

export class ProductModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly listHelper: ListHelper<ProductType>;
  private priceModule: PriceModule | null;

  constructor(
    db: Database,
    eventService?: EventService,
    priceModule?: PriceModule
  ) {
    this.db = db;
    this.eventService = eventService || null;
    this.listHelper = new ListHelper<ProductType>(db, {
      collection: 'Products',
      orderByField: 'created',
      orderDirection: 'desc',
      urlPath: '/v1/products',
      accountField: 'platform_account',
    });
    this.priceModule = priceModule || null;
  }

  /**
   * Products and prices each need the other, so the one that is built first
   * is given the other here.
   */
  UsePriceModule(priceModule: PriceModule): void {
    this.priceModule = priceModule;
  }

  /**
   * Create a new product.
   *
   * @param platformAccountId - The platform account ID
   * @param input - The input data for the product
   * @returns The created product
   */
  async CreateProduct(
    platformAccountId: string,
    input: CreateProductInput
  ): Promise<ProductType> {
    const validatedInput = ValidateUpdate(CreateProductSchema, input);

    const product = this.ProductObject(platformAccountId, validatedInput);

    if (validatedInput.default_price_data) {
      if (!this.priceModule) {
        throw AppError.From(
          ERRORS.INTERNAL_ERROR,
          'Price module is not configured'
        );
      }
      // The price is for this product, which is not stored yet, so the
      // check that its product exists is skipped.
      const price = await this.priceModule.CreatePrice(
        platformAccountId,
        { ...validatedInput.default_price_data, product: product.id },
        true
      );
      product.default_price = price.id;
    }

    await this.db.Set('Products', product.id, product);

    if (this.eventService) {
      await this.eventService.Emit(
        'product.created',
        product.platform_account,
        product
      );
    }
    return product;
  }

  ProductObject(
    platformAccountId: string,
    input: CreateProductInput
  ): ProductType {
    const product: ProductType = {
      id: GenerateId('prod_z'),
      object: 'product',
      active: input.active ?? true,
      created: Now(),
      default_price: null,
      description: input.description ?? null,
      images: input.images ?? [],
      marketing_features: input.marketing_features ?? [],
      livemode: GetAppConfig().livemode,
      metadata: input.metadata ?? {},
      name: input.name,
      package_dimensions: input.package_dimensions ?? null,
      shippable: input.shippable ?? null,
      statement_descriptor: input.statement_descriptor ?? null,
      tax_code: input.tax_code ?? null,
      unit_label: input.unit_label ?? null,
      updated: Now(),
      url: input.url ?? null,
      platform_account: platformAccountId,
    };
    return product;
  }

  /**
   * Get a product by its ID.
   *
   * @param id - The product ID
   * @returns The Product if found, null otherwise
   */
  async GetProduct(id: string): Promise<ProductType | null> {
    return this.db.Get<ProductType>('Products', id);
  }

  /**
   * A product that is the platform's. One that is missing, or another's, is
   * refused as not found.
   */
  async GetOwnedProduct(
    id: string,
    platformAccountId: string
  ): Promise<ProductType> {
    return OwnedByPlatform(
      await this.GetProduct(id),
      platformAccountId,
      ERRORS.PRODUCT_NOT_FOUND,
      id
    );
  }

  /**
   * Batch-load products by id, scoped to a single platform account.
   * Used by the expansion engine.
   */
  async BatchGet(
    ids: string[],
    platformAccount: string
  ): Promise<Map<string, ProductType>> {
    if (ids.length === 0) return new Map();
    const products = await this.db.Query<ProductType>({
      collection: 'Products',
      method: 'READ',
      parameters: [
        { key: 'id', operator: QueryOperators['in'], value: ids },
        {
          key: 'platform_account',
          operator: QueryOperators['=='],
          value: platformAccount,
        },
      ],
    });
    return new Map(products.map((product) => [product.id, product]));
  }

  /**
   * Update a product.
   * Emits an 'product.updated' event if EventService is configured.
   *
   * @param id - The Product ID
   * @param input - The fields to update
   * @returns The updated Product
   */
  async UpdateProduct(
    id: string,
    input: UpdateProductInput
  ): Promise<ProductType> {
    const validatedUpdate = ValidateUpdate(UpdateProductSchema, input);

    // The previous state, for the event and to merge metadata into
    const previousProduct = await this.GetProduct(id);

    if (validatedUpdate.default_price && previousProduct) {
      await this.RequireOwnActivePrice(
        previousProduct,
        validatedUpdate.default_price
      );
    }

    // A field given as null is unset. Unset, a list is empty.
    const { images, marketing_features, metadata, ...rest } = validatedUpdate;
    const updatePayload = {
      ...rest,
      ...(metadata !== undefined && {
        metadata: MergeMetadata(previousProduct?.metadata, metadata),
      }),
      ...(images !== undefined && { images: images ?? [] }),
      ...(marketing_features !== undefined && {
        marketing_features: marketing_features ?? [],
      }),
      updated: Now(),
    };

    await this.db.Update<ProductType>('Products', id, updatePayload);

    const product = await this.GetProduct(id);
    if (!product) {
      throw new Error('Product not found after update');
    }

    // Emit product.updated event
    if (this.eventService && previousProduct) {
      const previousAttributes = ExtractChangedFields(
        previousProduct as unknown as Record<string, unknown>,
        updatePayload as Record<string, unknown>
      );

      await this.eventService.Emit(
        'product.updated',
        product.platform_account,
        product,
        {
          previousAttributes,
        }
      );
    }

    return product;
  }

  /**
   * The price a product is given as its default has to be one of its own, and
   * active.
   */
  private async RequireOwnActivePrice(
    product: ProductType,
    priceId: string
  ): Promise<void> {
    if (!this.priceModule) {
      throw AppError.From(
        ERRORS.INTERNAL_ERROR,
        'Price module is not configured'
      );
    }
    const price = await this.priceModule.GetOwnedPrice(
      priceId,
      product.platform_account
    );
    if (IdOf(price.product) !== product.id) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'The default price of a product has to be one of its own prices.'
      );
    }
    if (!price.active) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'The default price of a product has to be an active price.'
      );
    }
  }

  /**
   * Delete a product.
   * Emits an 'product.deleted' event if EventService is configured.
   *
   * @param id - The product ID
   * @returns Deletion confirmation object
   */
  async DeleteProduct(id: string): Promise<ProductDeleted> {
    // Get the product before deletion for the event
    const product = await this.GetProduct(id);

    if (!product) {
      throw AppError.From(ERRORS.PRODUCT_NOT_FOUND);
    }

    await this.db.Delete('Products', id);

    // Emit product.deleted event
    if (this.eventService && product) {
      await this.eventService.Emit(
        'product.deleted',
        product.platform_account,
        product
      );
    }

    return {
      id,
      object: 'product',
      deleted: true,
    };
  }

  /**
   * List products
   */
  async ListProducts(
    options: ListOptions & ListProductsFiltersInput
  ): Promise<ListResult<ProductType>> {
    const { active, shippable, ids, url, ...listOptions } = options;

    // Build filters
    const filters: Record<string, unknown> = {};
    if (active !== undefined) filters.active = active;
    if (shippable !== undefined) filters.shippable = shippable;
    if (ids?.length) {
      filters.id = {
        operator: QueryOperators['in'],
        value: ids,
      };
    }
    if (url) filters.url = url;

    return this.listHelper.List({
      ...listOptions,
      filters: { ...listOptions.filters, ...filters },
    });
  }
}
