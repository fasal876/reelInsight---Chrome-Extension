const Header = ({ count }) => {
  return (
    <div className="text-center">
      <h1 className="text-8xl font-bold py-2">{count}</h1>
      <h4 className=" text-black/60 font-bold text-md py-2  ">
        Reels watched today
      </h4>
    </div>
  );
};

export default Header;
