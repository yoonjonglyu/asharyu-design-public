import React from 'react';
import { RouteObject } from 'react-router-dom';
import AboutFeature from '../features/about/AboutFeature';

const AboutRoutes: RouteObject = {
  path: '/about',
  element: <AboutFeature />,
};

export default AboutRoutes;
