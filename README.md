
# useThrottle

## Installation

Use the package manager yarn to install foobar.

```bash
yarn install
```

## Usage

```typescript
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


```

## Contributing

Pull requests are welcome. For major changes, please open an issue first
to discuss what you would like to change.

Please make sure to update tests as appropriate.

## License
