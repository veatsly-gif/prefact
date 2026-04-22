<?php

declare(strict_types=1);

namespace App\Service\Auth;

use App\Dto\Auth\LoginResponseDto;
use App\Dto\Auth\UserDto;
use App\Entity\User;
use App\Repository\UserRepository;
use App\Service\Auth\Exception\InvalidCredentialsException;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

/**
 * Business service responsible for authentication-related use cases.
 *
 * Controllers and commands must never touch repositories or the hasher
 * directly; they delegate to this service via DTOs.
 */
final class AuthService
{
    public function __construct(
        private readonly UserRepository $users,
        private readonly UserPasswordHasherInterface $hasher,
    ) {
    }

    /**
     * Verify credentials and return a DTO describing the authenticated user.
     *
     * This method intentionally does NOT start a session; session/firewall
     * handling lives in the security layer. It is used for programmatic
     * verification and is covered by unit tests.
     */
    public function authenticate(string $email, string $password): LoginResponseDto
    {
        $user = $this->users->findOneByEmail($email);

        if (!$user instanceof User || !$this->hasher->isPasswordValid($user, $password)) {
            throw new InvalidCredentialsException();
        }

        return new LoginResponseDto(UserDto::fromEntity($user));
    }

    public function describe(User $user): UserDto
    {
        return UserDto::fromEntity($user);
    }
}
