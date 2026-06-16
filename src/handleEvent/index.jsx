export default function index() {
    const handleDemoClick = () => {
        console.log("handleDemoClick");
    };

    const handleDemoClickParams = (fullName) => {
        console.log(`Hello ${fullName}`);
    }

  return (
    <div>
        <button onClick={handleDemoClick}>Demon click</button>
        <br />
        <button onClick={() => handleDemoClickParams("World")}>Demo Click Params</button>
    </div>
  )
}
