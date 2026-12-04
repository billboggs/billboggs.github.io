import {Navigate} from 'react-router-dom';

import About from '@billboggs/views/about';

import {ABOUT_PATH} from './constants';

const routes = [
  {
    element: <About />,
    path: ABOUT_PATH,
  },
  {
    element: <Navigate replace to={ABOUT_PATH} />,
    path: '*',
  },
];

export default routes;
