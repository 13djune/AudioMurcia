import React, { useEffect } from 'react';

const ELFSIGHT_SCRIPT_SRC = 'https://static.elfsight.com/platform/platform.js';

const GoogleReviews = () => {
  useEffect(() => {
    const existingScript = document.querySelector(
      `script[src="${ELFSIGHT_SCRIPT_SRC}"]`
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = ELFSIGHT_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="w-full overflow-hidden">
      <div
        className="elfsight-app-8e5a2260-130c-47e4-b666-c609d8f37176"
        data-elfsight-app-lazy
      />
    </div>
  );
};

export default GoogleReviews;
