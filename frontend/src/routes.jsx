import {
  appAction,
  chatAction,
  settingsAction,
  signInAction,
  signUpAction,
} from "./actions.js";
import { App } from "./App.jsx";
import { Chat } from "./chat/Chat.jsx";
import { ErrorPage } from "./errorPage/ErrorPage.jsx";
import { Homepage } from "./homepage/Homepage.jsx";
import { HydrateElement } from "./hydrateElement/HydrateElement.jsx";
import { appLoader, chatLoader, homepageLoader } from "./loaders.js";
import { Settings } from "./settings/Settings.jsx";
import { SignIn } from "./signIn/SignIn.jsx";
import { SignUp } from "./signUp/SignUp.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <HydrateElement />,
    children: [
      {
        index: true,
        element: <Homepage />,
        loader: homepageLoader,
      },
      {
        path: "/chats/:chatId",
        element: <Chat />,
        loader: chatLoader,
        action: chatAction,
      },
      {
        path: "/users/:userId/settings",
        element: <Settings />,
        action: settingsAction,
      },
    ],
    loader: appLoader,
    action: appAction,
  },
  {
    path: "/sign-up",
    element: <SignUp />,
    action: signUpAction,
  },
  {
    path: "/sign-in",
    element: <SignIn />,
    action: signInAction,
  },
];

export { routes };
