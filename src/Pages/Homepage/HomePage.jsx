import React from 'react';
import HeroImg from '../../assets/hero_img.jpg'
import Allbooks from "./Allbooks"
const HomePage = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-[80vh] rounded-2xl w-9/12 mx-auto my-8">
        <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
          <img
            src={HeroImg}
            className="max-w-sm rounded-lg shadow-2xl"
          />
          <div className='space-y-5'>
            <h1 className="text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
            <button className="btn btn-success">View The list</button>
          </div>
        </div>
      </div>
      <div>
        <Allbooks />
      </div>
    </div>
  );
};

export default HomePage;