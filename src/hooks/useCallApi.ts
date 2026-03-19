import { useEffect, useState } from "react";
import { getTodoApi } from "../utils/storage";

export function useCallApi() {
    const [data, setData] = useState<any>();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>();

    useEffect(() => {
        fetchApi()
    }, [])

    async function fetchApi() {
        try {
            setLoading(true);
            const res = await getTodoApi();
            if (res?.success) {
                setData(res.data)
            }
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false);
        }
    }

    return {
        data,
        loading,
        error,
        refetch: fetchApi,
    }
}