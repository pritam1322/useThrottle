import { useEffect, useRef, useState } from "react";

export function useThrottle<T>(value: T, delay : number = 1000): T{
    const [throttledValue, setThrottledValue] = useState(value);
    const lastRan = useRef(Date.now());

    useEffect(()=> {
        const handler = setTimeout(() => {
            setThrottledValue(value);
            lastRan.current = Date.now();
        }, delay - (Date.now() - lastRan.current))

        return () => clearTimeout(handler);
    },[value, delay]);

    return throttledValue;
}