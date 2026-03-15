import axios from 'axios';

const API_KEY = '55034469-fe8c7c81350cc4405e2a2064a';

export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios
    .get('https://pixabay.com/api/', { params })
    .then(res => res.data);
}
