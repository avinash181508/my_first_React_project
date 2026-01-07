import TabButton from "./TabButton";
import {useState} from 'react';
import { EXAMPLES } from "../p3data";

export default function Examples(){
    const [selectedTopic, setSelectedTopic] = useState(null);

    function handleSelect(selectedButton){
        setSelectedTopic(selectedButton);
    }
    
    let tabContent = <p>Please Select a topic.</p>
    if(selectedTopic){
        tabContent= (
            <div id="tab-content">
                <h2>{EXAMPLES[selectedTopic].title}</h2>
                <p>{EXAMPLES[selectedTopic].description}</p>
                <pre>
                    <code>
                        {EXAMPLES[selectedTopic].code}
                    </code>
                </pre>
            </div>
        )
    }

    
    return(
        <section id="examples">
            <menu>
                <TabButton isSelected={selectedTopic==='components'} onSelect={() => handleSelect('components')}>Components</TabButton>
                <TabButton isSelected={selectedTopic==='jsx'} onSelect={() => handleSelect('jsx')}>JSX</TabButton>
                <TabButton isSelected={selectedTopic==='props'} onSelect={() => handleSelect('props')}>Props</TabButton>
                <TabButton isSelected={selectedTopic==='state'} onSelect={() => handleSelect('state')}>State</TabButton>
            </menu>
            {tabContent}
        </section>
    )
}