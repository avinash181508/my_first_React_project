import CoreConceptComp from "./CoreconceptComp";
import { CORE_CONCEPTS_OBJ } from "../p3data.js";

export default function CoreConcepts(){
    return(
        <section id="core-concepts">
        <h2>Core Concepts</h2>
        <ul>
           {CORE_CONCEPTS_OBJ.map((concept) => (
            <CoreConceptComp key={concept.title} {...concept}/>
           ))}
        </ul>
        </section>
    )
}