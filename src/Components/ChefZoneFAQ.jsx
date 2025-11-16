import React from 'react';

const ChefZoneFAQ = () => {
    return (
        <div>
             <div className="space-y-3 my-5">

      {/* Question 1 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="chefzone-accordion" defaultChecked />
        <div className="collapse-title font-semibold">
          What makes Chef Zone Restaurant special?
        </div>
        <div className="collapse-content text-sm">
          We serve freshly prepared dishes cooked by expert chefs using premium
          ingredients to ensure the best taste and quality.
        </div>
      </div>

      {/* Question 2 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="chefzone-accordion" />
        <div className="collapse-title font-semibold">
          Do you offer home delivery or takeaway?
        </div>
        <div className="collapse-content text-sm">
          Yes! We offer fast home delivery and pickup services through our
          website and popular delivery partners.
        </div>
      </div>

      {/* Question 3 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="chefzone-accordion" />
        <div className="collapse-title font-semibold">
          Are reservations required for dining?
        </div>
        <div className="collapse-content text-sm">
          Reservations are not mandatory, but we recommend booking during
          weekends and peak hours for better seating.
        </div>
      </div>

      {/* Question 4 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="chefzone-accordion" />
        <div className="collapse-title font-semibold">
          Do you have vegetarian or halal food options?
        </div>
        <div className="collapse-content text-sm">
          Yes! We serve 100% halal food and have a wide variety of vegetarian,
          vegan, and gluten-free options.
        </div>
      </div>

      {/* Question 5 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="chefzone-accordion" />
        <div className="collapse-title font-semibold">
          What are your restaurant operating hours?
        </div>
        <div className="collapse-content text-sm">
          We are open daily from 10:00 AM to 11:00 PM, including weekends.
        </div>
      </div>

    </div>
        </div>
    );
};

export default ChefZoneFAQ;