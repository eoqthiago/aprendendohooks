import { useMemo } from "react"

type Props = {
    data: number[];
}

export function AprendendoUseMemoComp ({data}: Props) {
    const resultado = useMemo(() => {
        return data.length + 3;
        
    }, [data.length]);

    return (
        <div>
            <p>Total: {resultado}</p>
        </div>
    )
}