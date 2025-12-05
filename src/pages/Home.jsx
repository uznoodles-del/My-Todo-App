export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Todo App</h1>
      <p className="text-lg text-gray-600">
        Create your own todo list and manage your tasks easily.
      </p>
      <div className="flex gap-5 justify-center mt-6 items-center flex-col font-bold">
        <div className=" mt-30 ">
          <p>I make todos for job/company<input type="checkbox" defaultChecked={false} className="checkbox checkbox-xl" /></p>
        </div>
        <div>
          <p>I make todos for personal use<input type="checkbox" defaultChecked={false} className="checkbox checkbox-xl" /></p>
        </div>
      </div>
    </div>
  );
}
