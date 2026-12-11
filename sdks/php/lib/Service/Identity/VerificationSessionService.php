<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service\Identity;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class VerificationSessionService extends \Zoneless\Service\AbstractService
{
    /**
     * Returns a list of VerificationSessions your platform created. The
     * sessions are returned sorted by creation date, with the most recent
     * appearing first.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/list
     *
     * @param null|array{client_reference_id?: string, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, related_account?: string, starting_after?: string, status?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Identity\VerificationSession>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/identity/verification_sessions', $params, $opts);
    }

    /**
     * Cancels a VerificationSession. The seller can no longer use the session
     * URL to complete the check. Sessions that are already `canceled` or
     * `verified` cannot be canceled.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/cancel
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Identity\VerificationSession
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function cancel($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/identity/verification_sessions/%s/cancel', $id), $params, $opts);
    }

    /**
     * Creates a VerificationSession object. Send the seller to the returned
     * `url` to start the check. The check is started with the provider
     * credentials saved in your platform identity settings; without them the
     * request is rejected.
     *
     * Platforms create sessions for their connected accounts. A connected
     * account can create a session for itself only, and must pass its own ID as
     * `related_account`.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/create
     *
     * @param null|array{client_reference_id?: string, expand?: string[], metadata?: null|array<string, null|string>, options?: array{document?: array{allowed_types?: string[], require_live_capture?: bool, require_matching_selfie?: bool}}, provided_details?: array{email?: null|string, phone?: null|string}, related_account: string, related_person?: string, return_url?: string, type?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Identity\VerificationSession
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/identity/verification_sessions', $params, $opts);
    }

    /**
     * Redacts a VerificationSession. The session is kept for reporting, but its
     * link, client secret, details and metadata are removed. Redaction is
     * irreversible.
     *
     * The session is marked `redacted` as soon as the request succeeds, rather
     * than reporting a redaction in progress.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/redact
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Identity\VerificationSession
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function redact($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/identity/verification_sessions/%s/redact', $id), $params, $opts);
    }

    /**
     * Retrieves a VerificationSession object.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Identity\VerificationSession
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/identity/verification_sessions/%s', $id), $params, $opts);
    }

    /**
     * Updates a VerificationSession object. Only sessions with the
     * `requires_input` status can be updated. Metadata is merged into the
     * values already on the session.
     *
     * The session `type` cannot be changed once it is created, and a request
     * with no parameters is rejected.
     *
     * @see https://docs.zoneless.com/identity-verification-sessions/update
     *
     * @param string $id
     * @param null|array{expand?: string[], metadata?: null|array<string, null|string>, options?: array{document?: array{allowed_types?: string[], require_live_capture?: bool, require_matching_selfie?: bool}}, provided_details?: array{email?: null|string, phone?: null|string}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Identity\VerificationSession
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/identity/verification_sessions/%s', $id), $params, $opts);
    }
}
