import { LevelContext } from "./levelcontext";

export default function SectionContext({level, children}: { level: number, children: React.ReactNode }) {
    return(
        <section>
            <LevelContext value={level}>
                {children}
            </LevelContext>
        </section>
    )
}