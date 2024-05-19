import React from 'react';
import Header from './components/header';

const AppLayout = ({ children, skipLayout }) => {
    if (skipLayout) return children;
    return (
        <div className="flex flex-col w-full h-auto justify-center items-center">
      <Header />

      <div className="flex flex-col md:flex-row w-full h-full py-8 px-4  lg:items-start lg:justify-center">
     {children}
      </div>
      </div>
    );
  };

export default AppLayout