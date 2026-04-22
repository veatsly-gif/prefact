<?php

declare(strict_types=1);

namespace App\Security;

use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Http\Event\LogoutEvent;

final class JsonLogoutResponseListener implements EventSubscriberInterface
{
    public function onLogout(LogoutEvent $event): void
    {
        if (null !== $event->getResponse()) {
            return;
        }
        if (!str_starts_with($event->getRequest()->getPathInfo() ?? '', '/api')) {
            return;
        }

        $event->setResponse(new Response(status: Response::HTTP_NO_CONTENT));
    }

    public static function getSubscribedEvents(): array
    {
        return [LogoutEvent::class => ['onLogout', 100]];
    }
}
