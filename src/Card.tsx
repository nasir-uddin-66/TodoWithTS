export default function Card() {
    return (
      <div className="card lg:card-side bg-base-100 shadow-sm max-w-2xl mx-auto mt-20">
        <figure>
          <div className="w-100 h-100 rounded bg-gray-600"></div>
        </figure>
        <div className="card-body">
          <h2 className="card-title">Add Your Todo Here:</h2>

          <div className="card-actions justify-end mt-auto">
            <button className="btn btn-primary ">Listen</button>
          </div>
        </div>
      </div>
    );
}