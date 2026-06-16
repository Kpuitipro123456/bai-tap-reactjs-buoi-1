export default function index() {
    const username = "World";
    const title = "Quantum Theory";
    const description = "Quantum physics";

    const renderBook = () => {
        return (
            <div>
                <h1>Tiêu đề: {title}</h1>
                <p>Mô tả: {description}</p>
            </div>
        )
    };
    
  return (
    <div>
        <div>{username}</div>
        {renderBook()}
    </div>
  )
}
