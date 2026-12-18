import { API_URL } from '../api';
import axios from 'axios';
import { useState, useEffect } from 'react';

export const useTours = () => {
    const [allTours, setAllTours] = useState([]);
    useEffect(() => {
        let url = `${API_URL}/tours`;
        axios.get(url)
            .then(result => setAllTours(result.data))
    }, [])
    return [allTours, setAllTours]
}
