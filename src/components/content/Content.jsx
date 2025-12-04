import React from 'react';
import './Content.css';

function Content() {
  return (
    <div className="content">
      <h2 className="content__title">Welcome to Mdigital website</h2>
      <p className="content__text">Here is some information about our company. We're excited to share our journey with you</p>
      <img src="https://media.licdn.com/dms/image/v2/D4D22AQFQVeQsOKAqkg/feedshare-shrink_800/B4DZoGgfJPHYAg-/0/1761045774013?e=2147483647&v=beta&t=K-JrKnzFQpqtZQtYtz_Tms-mSd41f3ROBnWXg-3iu7A" alt="Content Image" className="content__image" />
    </div>
  );
}

export default Content;
