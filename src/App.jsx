import { useState } from "react";
function App() {
    const [count, setCount] = useState([]);
    console.log(count)




    return (
        <>
            <div>
                {/* Show number of items */}
                <p>Count: {count.length}</p>
            </div>
            <div>
                <button onClick={() => setCount([...count, "LED"])} className={"bg-blue-500 text-white px-4 py-2 rounded m-2 focus:bg-green-500"}>LED</button>
                <button onClick={() => setCount([...count, "buzzer"])} className={"bg-blue-500 text-white px-4 py-2 rounded m-2 focus:bg-green-500"}>buzzer</button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded m-2 focus:bg-green-500" onClick={() => setCount([...count, "dht"])}>dht</button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded m-2 focus:bg-green-500" onClick={() => setCount([...count, "sensor"])}>sensor</button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded m-2 focus:bg-green-500" onClick={() => setCount([...count, "motor"])}>motor</button>
            </div>

            <h1>SHOPING Cart</h1>
            {<ul>
                {count.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>}
        </>

    );
}
export default App;