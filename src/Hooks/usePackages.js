import { API_URL } from '../api';
import axios from 'axios';
import { useState, useEffect } from 'react';

export const usePackages = () => {
    const [packages, setPackages] = useState([]);
    const [loader, setLoader] = useState(false);
    useEffect(() => {
        setLoader(true);
        let url = `${API_URL}/packages`;
        axios.get(url)
            .then(result => {
                setPackages(result.data)
                setLoader(false)
            })
            .catch(e => { })
            .finally(() => { setLoader(false) });
    }, [])
    return [packages, setPackages]
}
