<?php

declare(strict_types=1);

namespace App\Tests\Unit\Service\Auth;

use App\Entity\User;
use App\Repository\UserRepository;
use App\Service\Auth\AuthService;
use App\Service\Auth\Exception\InvalidCredentialsException;
use PHPUnit\Framework\TestCase;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

final class AuthServiceTest extends TestCase
{
    public function testAuthenticateReturnsUserDtoOnValidCredentials(): void
    {
        $user = new User('jane@prefact.local');
        $user->setDisplayName('Jane');
        $user->setPassword('hashed');

        $users = $this->createMock(UserRepository::class);
        $users->expects(self::once())
            ->method('findOneByEmail')
            ->with('jane@prefact.local')
            ->willReturn($user);

        $hasher = $this->createMock(UserPasswordHasherInterface::class);
        $hasher->expects(self::once())
            ->method('isPasswordValid')
            ->with($user, 'secret')
            ->willReturn(true);

        $service = new AuthService($users, $hasher);
        $response = $service->authenticate('jane@prefact.local', 'secret');

        self::assertSame('jane@prefact.local', $response->user->email);
        self::assertSame('Jane', $response->user->displayName);
        self::assertContains('ROLE_USER', $response->user->roles);
    }

    public function testAuthenticateThrowsWhenUserIsMissing(): void
    {
        $users = $this->createMock(UserRepository::class);
        $users->method('findOneByEmail')->willReturn(null);

        $hasher = $this->createMock(UserPasswordHasherInterface::class);
        $hasher->expects(self::never())->method('isPasswordValid');

        $service = new AuthService($users, $hasher);

        $this->expectException(InvalidCredentialsException::class);
        $service->authenticate('ghost@prefact.local', 'secret');
    }

    public function testAuthenticateThrowsWhenPasswordIsInvalid(): void
    {
        $user = new User('jane@prefact.local');
        $user->setPassword('hashed');

        $users = $this->createMock(UserRepository::class);
        $users->method('findOneByEmail')->willReturn($user);

        $hasher = $this->createMock(UserPasswordHasherInterface::class);
        $hasher->method('isPasswordValid')->willReturn(false);

        $service = new AuthService($users, $hasher);

        $this->expectException(InvalidCredentialsException::class);
        $service->authenticate('jane@prefact.local', 'wrong');
    }

    public function testDescribeMapsEntityToDto(): void
    {
        $user = new User('jane@prefact.local');
        $user->setDisplayName('Jane');
        $user->setRoles(['ROLE_ADMIN']);

        $service = new AuthService(
            $this->createMock(UserRepository::class),
            $this->createMock(UserPasswordHasherInterface::class),
        );

        $dto = $service->describe($user);

        self::assertSame('jane@prefact.local', $dto->email);
        self::assertSame('Jane', $dto->displayName);
        self::assertContains('ROLE_ADMIN', $dto->roles);
        self::assertContains('ROLE_USER', $dto->roles);
    }
}
