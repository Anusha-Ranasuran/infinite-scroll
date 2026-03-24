import React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchItems } from "../api/item";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import '../index.css';


const TanstackExample = () => {
  const { data, error, status, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["items"],
      queryFn: fetchItems,
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextPage,
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [fetchNextPage, inView]);

  return status === "pending" ? (
    <div>Loading...</div>
  ) : status === "error" ? (
    <div>{error.message}</div>
  ) : (
    <div className="container">
      {data.pages.map((page) => {
        return (
          <div key={page.currentPage} className="container">
            {page.data.map((item) => {
              return (
                <div key={item.id} className="item-card">
                  {item.name}
                </div>
              );
            })}
          </div>
        );
      })}

      <div ref={ref}>{isFetchingNextPage && "Loading..."}</div>
    </div>
  );
};

export default TanstackExample;
