import { Router } from "express";
import { ItemRoutes } from "../modules/item/item.route";
import { DonationRequestRoutes } from "../modules/donationRequest/donationRequest.route";
import { AdminRoutes } from "../modules/admin/admin.route";
import { DonorRoutes } from "../modules/donor/donor.route";
import { FundingRoutes } from "../modules/funding/funding.route";
import { ChatRoutes } from "../modules/chat/chat.route";

const router = Router();

interface ModuleRoute {
    path: string;
    route: Router;
}

const moduleRoutes: ModuleRoute[] = [
    {
        path: "/items",
        route: ItemRoutes,
    },
    {
        path: "/donation-requests",
        route: DonationRequestRoutes,
    },
    {
        path: "/admin",
        route: AdminRoutes,
    },
    {
        path: "/donors",
        route: DonorRoutes,
    },
    {
        path: "/funding",
        route: FundingRoutes,
    },
    {
        path: "/chats",
        route: ChatRoutes,
    },
];

moduleRoutes.forEach(({ path, route }) => {
    router.use(path, route);
});

export default router;