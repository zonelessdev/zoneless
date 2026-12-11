// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  Account,
  AccountDeletedResponse,
  ExternalWallet,
  ExternalWalletDeletedResponse,
  LoginLink,
  Person,
  PersonDeleted,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateAccountInput,
  CreateExternalWalletInput,
  CreatePersonInput,
  ExpandableInput,
  ListAccountsInput,
  ListExternalWalletsInput,
  ListPersonsInput,
  RejectAccountInput,
  UpdateAccountInput,
  UpdateExternalWalletInput,
  UpdatePersonInput,
} from './Inputs';

export class Accounts extends BaseResource {
  /**
   * Creates a connected account for one of your users. For most use cases you only need to provide `country` and `email`; the onboarding flow collects the rest.
   *
   * @see https://docs.zoneless.com/accounts/create
   */
  create(options?: RequestExtraOptions): Promise<Account>;
  create(
    params?: CreateAccountInput,
    options?: RequestExtraOptions
  ): Promise<Account>;
  create(params?: object, options?: RequestExtraOptions): Promise<Account> {
    return this.Send<Account>('POST', `/accounts`, params, options);
  }

  /**
   * Returns a list of accounts connected to your platform. This endpoint requires a platform API key.
   *
   * @see https://docs.zoneless.com/accounts/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Account>;
  list(
    params?: ListAccountsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Account>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Account> {
    return this.SendList<Account>(`/accounts`, params, options);
  }

  /**
   * Retrieves the account that the API key belongs to.
   *
   * @see https://docs.zoneless.com/accounts/retrieve-current
   */
  retrieveCurrent(options?: RequestExtraOptions): Promise<Account>;
  retrieveCurrent(
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<Account>;
  retrieveCurrent(
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Account> {
    return this.Send<Account>('GET', `/accounts/me`, params, options);
  }

  /**
   * Retrieves the details of an account.
   *
   * @see https://docs.zoneless.com/accounts/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Account>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Account>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Account> {
    return this.Send<Account>('GET', `/accounts/${id}`, params, options);
  }

  /**
   * Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/accounts/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Account>;
  update(
    id: string,
    params?: UpdateAccountInput,
    options?: RequestExtraOptions
  ): Promise<Account>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Account> {
    return this.Send<Account>('POST', `/accounts/${id}`, params, options);
  }

  /**
   * Deletes a connected account that you manage.
   *
   * @see https://docs.zoneless.com/accounts/delete
   */
  del(
    id: string,
    options?: RequestExtraOptions
  ): Promise<AccountDeletedResponse>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<AccountDeletedResponse>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<AccountDeletedResponse> {
    return this.Send<AccountDeletedResponse>(
      'DELETE',
      `/accounts/${id}`,
      params,
      options
    );
  }

  /**
   * Rejects an account that you have flagged as suspicious. Only accounts where your platform is liable for negative account balances, which includes Custom and Express accounts, can be rejected, and only after all balances are zero.
   *
   * @see https://docs.zoneless.com/accounts/reject
   */
  reject(
    id: string,
    params: RejectAccountInput,
    options?: RequestExtraOptions
  ): Promise<Account> {
    return this.Send<Account>(
      'POST',
      `/accounts/${id}/reject`,
      params,
      options
    );
  }

  /**
   * Unrejects an account that your platform rejected before. Payments and payouts are enabled again only if nothing else restricts them: one that you paused apart from the rejection stays paused.
   *
   * @see https://docs.zoneless.com/accounts/unreject
   */
  unreject(id: string, options?: RequestExtraOptions): Promise<Account>;
  unreject(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Account>;
  unreject(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Account> {
    return this.Send<Account>(
      'POST',
      `/accounts/${id}/unreject`,
      params,
      options
    );
  }

  /**
   * Creates a new external wallet for a connected account. The wallet address is screened against sanctions lists before being added. The wallet becomes the default for USDC payouts if it's the first one added.
   *
   * @see https://docs.zoneless.com/external-wallets/create
   */
  createExternalAccount(
    id: string,
    params: CreateExternalWalletInput,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet> {
    return this.Send<ExternalWallet>(
      'POST',
      `/accounts/${id}/external_accounts`,
      params,
      options
    );
  }

  /**
   * Returns a list of external wallets for a given connected account. The wallets are returned in sorted order, with the most recently created wallets appearing first.
   *
   * @see https://docs.zoneless.com/external-wallets/list
   */
  listExternalAccounts(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<ExternalWallet>;
  listExternalAccounts(
    id: string,
    params?: ListExternalWalletsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<ExternalWallet>;
  listExternalAccounts(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<ExternalWallet> {
    return this.SendList<ExternalWallet>(
      `/accounts/${id}/external_accounts`,
      params,
      options
    );
  }

  /**
   * Retrieves the details of an existing external wallet.
   *
   * @see https://docs.zoneless.com/external-wallets/retrieve
   */
  retrieveExternalAccount(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet>;
  retrieveExternalAccount(
    account: string,
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet>;
  retrieveExternalAccount(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet> {
    return this.Send<ExternalWallet>(
      'GET',
      `/accounts/${account}/external_accounts/${id}`,
      params,
      options
    );
  }

  /**
   * Updates the metadata, account holder name, account holder type, and default status of an external wallet. The wallet address cannot be changed; delete the wallet and create a new one instead.
   *
   * @see https://docs.zoneless.com/external-wallets/update
   */
  updateExternalAccount(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet>;
  updateExternalAccount(
    account: string,
    id: string,
    params?: UpdateExternalWalletInput,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet>;
  updateExternalAccount(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<ExternalWallet> {
    return this.Send<ExternalWallet>(
      'POST',
      `/accounts/${account}/external_accounts/${id}`,
      params,
      options
    );
  }

  /**
   * Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.
   *
   * @see https://docs.zoneless.com/external-wallets/delete
   */
  deleteExternalAccount(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<ExternalWalletDeletedResponse>;
  deleteExternalAccount(
    account: string,
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<ExternalWalletDeletedResponse>;
  deleteExternalAccount(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<ExternalWalletDeletedResponse> {
    return this.Send<ExternalWalletDeletedResponse>(
      'DELETE',
      `/accounts/${account}/external_accounts/${id}`,
      params,
      options
    );
  }

  /**
   * Creates a login link for a connected account to access the Express Dashboard. Login links are single-use and expire after 5 minutes.
   *
   * @see https://docs.zoneless.com/login-links/create
   */
  createLoginLink(
    id: string,
    options?: RequestExtraOptions
  ): Promise<LoginLink>;
  createLoginLink(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<LoginLink>;
  createLoginLink(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<LoginLink> {
    return this.Send<LoginLink>(
      'POST',
      `/accounts/${id}/login_links`,
      params,
      options
    );
  }

  /**
   * Creates a new person associated with an account. Persons represent the owners, directors, executives, or representatives of a business. All parameters are optional, so you can create a minimal person and update it later.
   *
   * @see https://docs.zoneless.com/persons/create
   */
  createPerson(id: string, options?: RequestExtraOptions): Promise<Person>;
  createPerson(
    id: string,
    params?: CreatePersonInput,
    options?: RequestExtraOptions
  ): Promise<Person>;
  createPerson(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Person> {
    return this.Send<Person>(
      'POST',
      `/accounts/${id}/persons`,
      params,
      options
    );
  }

  /**
   * Returns a list of people associated with the account's legal entity. The people are returned sorted by creation date, with the most recent people appearing first.
   *
   * @see https://docs.zoneless.com/persons/list
   */
  listPersons(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<Person>;
  listPersons(
    id: string,
    params?: ListPersonsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Person>;
  listPersons(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Person> {
    return this.SendList<Person>(`/accounts/${id}/persons`, params, options);
  }

  /**
   * Retrieves an existing person.
   *
   * @see https://docs.zoneless.com/persons/retrieve
   */
  retrievePerson(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<Person>;
  retrievePerson(
    account: string,
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Person>;
  retrievePerson(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Person> {
    return this.Send<Person>(
      'GET',
      `/accounts/${account}/persons/${id}`,
      params,
      options
    );
  }

  /**
   * Updates an existing person. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/persons/update
   */
  updatePerson(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<Person>;
  updatePerson(
    account: string,
    id: string,
    params?: UpdatePersonInput,
    options?: RequestExtraOptions
  ): Promise<Person>;
  updatePerson(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Person> {
    return this.Send<Person>(
      'POST',
      `/accounts/${account}/persons/${id}`,
      params,
      options
    );
  }

  /**
   * Deletes an existing person's relationship to the account's legal entity.
   *
   * @see https://docs.zoneless.com/persons/delete
   */
  deletePerson(
    account: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<PersonDeleted>;
  deletePerson(
    account: string,
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<PersonDeleted>;
  deletePerson(
    account: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PersonDeleted> {
    return this.Send<PersonDeleted>(
      'DELETE',
      `/accounts/${account}/persons/${id}`,
      params,
      options
    );
  }
}
