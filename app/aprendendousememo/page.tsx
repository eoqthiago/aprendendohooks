import { AprendendoUseMemoComp } from "@/components/aprendendousememo";




export default function AprendendoUseMemo () {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <AprendendoUseMemoComp data={[1,2,3,4]}/>
        </div>
    );
}