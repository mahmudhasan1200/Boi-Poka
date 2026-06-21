import { Suspense } from "react";
import bannerImg from "../../assets/books.jpg";
import Books from "../Books/Books";
import { useRouteLoaderData } from "react-router";
const BannerAndBooks = () => {
  // Book Data
  const booksData = useRouteLoaderData("root");

  return (
    <div>
      {/* Banner Part  */}
      <div className="bg-[#0D131313] rounded-3xl flex justify-around items-center p-16 mt-10">
        <div>
          <h1 className="text-[#131313] text-[56px] font-bold">
            Books to freshen up <br /> your bookshelf
          </h1>
          <button className="bg-[#23BE0A] mt-6 text-white font-semibold btn btn-ghost rounded-lg">
            View the details
          </button>
        </div>
        <div className="w-1/2 ">
          <img className="rounded-3xl" src={bannerImg} alt="" />
        </div>
      </div>
      {/* Books Data  */}
      <div className="flex flex-col items-center">
        <Suspense
          fallback={
            <div>
              <span
                className="mt-14"
                className="loading loading-dots loading-xl"
              ></span>
            </div>
          }
        >
          <Books booksData={booksData}></Books>
        </Suspense>
      </div>
    </div>
  );
};

export default BannerAndBooks;
