<?php

namespace Zoneless\Exception;

/**
 * Never thrown: Zoneless has no cards. Kept so that a `catch` written for it still loads.
 */
class CardException extends ApiErrorException {}
