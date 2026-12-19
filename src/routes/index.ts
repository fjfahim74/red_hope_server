import { Router } from "express";
import { ItemRoutes } from "../modules/item/item.route";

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
];

moduleRoutes.forEach(({ path, route }) => {
    router.use(path, route);
});

export default router;