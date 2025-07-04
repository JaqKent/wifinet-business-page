import Contacto from '~screens/contacto/contacto';
import Home from '~screens/home';

export interface AppRoute {
  path: string;
  element: JSX.Element;
}

const appRoutes: AppRoute[] = [
  { path: '/', element: <Home /> },
  { path: '/contacto', element: <Contacto /> },
];

export default appRoutes;
