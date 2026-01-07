import reactLogo from '../assets/react-core-concepts.png';

const descriptions = ['Fundamental','Core', 'Basic'];

function genRandomInt(max){
    return Math.floor(Math.random()*(max+1));
}

export default function Header(){
    const reactDescriptions = descriptions[genRandomInt(2)];

    return(
        <header>
            <img src={reactLogo} alt="react-logo"/>
            <h1>React Essentials</h1>
            <p>{reactDescriptions} React concepts you will need for almost any app you are going to build!</p>
            <main><h3>Time to get started!</h3></main>
        </header>
    )
}