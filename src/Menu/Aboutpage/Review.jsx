import React, { useEffect, useState } from 'react';

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const incrementTime = Math.floor(duration / end);

    const counter = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(counter);
      }
    }, incrementTime);

    return () => clearInterval(counter);
  }, [end, duration]);

  return <h6>{count}</h6>;
};

export default function Reviewsection() {
  return (
    <div className="review-container">
      <div>
        <Counter end={100} />
        <h4>CUSTOMER SATISFACTION</h4>
      </div>

      <div>
        <Counter end={1250} />
        <h4>
          TIGHTENED BOLTS
        </h4>
      </div>

      <div>
        <Counter end={15} />
        <h4>
          CARS REPAIRED PER DAY
        </h4>
      </div>

      <div>
        <Counter end={702} />
        <h4>
          TIRES REPAIRED A YEAR
        </h4>
      </div>
    </div>
  );
}
