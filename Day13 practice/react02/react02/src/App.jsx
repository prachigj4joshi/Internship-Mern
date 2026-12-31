import Product from './components/Product';
import CounterV1 from './components/CounterV1';

function App() {
    return <>
        <main className="container">

            <h1 className="text-danger">
                Hello,React!
            </h1>

            <p className="text-primary">
                This is my second react application.
            </p>

            <hr/>

            <Product id={1} name="iphone 17" price={12000.0}>
                <div>Best Seller</div>
                <div>sale</div>
            </Product>

            <Product id={2} name="Mac Book Pro" price={23000.0}>
                <div>~~~~~~~~~~~~~~~~~</div>
            </Product>

            <hr/>

            <CounterV1/>

            <hr/>

        </main>
    </>
}

export default App