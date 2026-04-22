<?php

declare(strict_types=1);

namespace App\Controller\Api;

use App\Dto\Auth\LoginRequestDto;
use App\Dto\Auth\LoginResponseDto;
use App\Dto\Auth\UserDto;
use App\Entity\User;
use App\Service\Auth\AuthService;
use Nelmio\ApiDocBundle\Attribute\Model;
use OpenApi\Attributes as OA;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

#[AsController]
#[OA\Tag(name: 'Auth')]
#[Route('/api/auth', name: 'app_api_auth_')]
final class AuthController
{
    public function __construct(
        private readonly AuthService $authService,
    ) {
    }

    /**
     * The authenticator itself is handled by the Symfony firewall
     * (`json_login`). This action only exists to expose the route and
     * document the request/response shape in OpenAPI.
     */
    #[Route('/login', name: 'login', methods: ['POST'])]
    #[OA\RequestBody(required: true, content: new Model(type: LoginRequestDto::class))]
    #[OA\Response(
        response: 200,
        description: 'Authenticated user and established session cookie.',
        content: new Model(type: LoginResponseDto::class),
    )]
    #[OA\Response(response: 401, description: 'Invalid credentials.')]
    public function login(): never
    {
        throw new \LogicException('This endpoint is handled by the security firewall (json_login).');
    }

    #[Route('/logout', name: 'logout', methods: ['POST'])]
    #[OA\Response(response: 204, description: 'Session terminated.')]
    public function logout(): never
    {
        throw new \LogicException('This endpoint is handled by the security firewall (logout).');
    }

    #[Route('/me', name: 'me', methods: ['GET'])]
    #[OA\Response(
        response: 200,
        description: 'Currently authenticated user.',
        content: new Model(type: UserDto::class),
    )]
    #[OA\Response(response: 401, description: 'Not authenticated.')]
    public function me(#[CurrentUser] ?User $user): JsonResponse
    {
        if (!$user instanceof User) {
            return new JsonResponse(['message' => 'Not authenticated.'], 401);
        }

        return new JsonResponse($this->authService->describe($user));
    }
}
