import React from 'react';
import { Link } from 'react-router';

const AllRecipesBtn = () => {
    return (
        <div>
             <div className="my-5 flex justify-center items-center">
            <Link to="/recipes"><button className="btn rounded-md bg-sky-500 px-4 py-2 text-white transition-colors hover:bg-sky-600 dark:bg-sky-700 "> See All Recipes</button></Link>
        </div>
        </div>
    );
};

export default AllRecipesBtn;