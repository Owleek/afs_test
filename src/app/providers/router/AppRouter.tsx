import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PATH } from "../../../shared/routing";
import LoginPage from "../../../pages/LoginPage";
import MainLayout from "../../../app/ui/MainLayout";
import SearchPage from "../../../pages/SearchPage"
import SettingsPage from "../../../pages/SettingsPage"
import OrganizationsPage from "../../../pages/OrganizationsPage"
import ContractorsPage from "../../../pages/ContractorsPage"
import ClientsPage from "../../../pages/ClientsPage"

const router = createBrowserRouter([
    {
        path: PATH.LOGIN,
        element: <LoginPage />,
    },
    {
        path: PATH.ROOT,
        element: <MainLayout />,
        children: [
            {
                path: PATH.BUSINESS,
                children: [
                    {
                        path: PATH.BUSINESS_ORGANIZATIONS,
                        element: <OrganizationsPage />,
                    },
                    {
                        path: PATH.BUSINESS_CONTRACTORS,
                        element: <ContractorsPage />,
                    },
                    {
                        path: PATH.BUSINESS_CLIENTS,
                        element: <ClientsPage />,
                    },
                ],
            },
            {
                path: PATH.SEARCH,
                element: <SearchPage />,
            },
            {
                path: PATH.SETTINGS,
                element: <SettingsPage />,
            }
        ]
    }
]);

export const AppRouter = () => <RouterProvider router={router} />;