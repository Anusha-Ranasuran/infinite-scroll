import React, { useEffect, useRef, useState, useCallback } from "react";

const IntersectionObserverComponent = () => {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  useEffect(() => {
    const fetchImages = async () => {
      if (isFetching || !hasMore) return;

      setIsFetching(true);

      setTimeout(async ()=> {
        try {
        const response = await fetch(
          `https://picsum.photos/v2/list?page=${page}&limit=10`
        );

        const data = await response.json();

        if (data.length === 0) {
          setHasMore(false);
        } else {
          setImages((prev) => [...prev, ...data]);
        }
      } catch (error) {
        console.error(error);
      }

      setIsFetching(false);
      },1000)
    };

    fetchImages();
  }, [page]);

  const handleObserver = useCallback(
    (entries) => {
      console.log(entries, "entries");
      const entry = entries[0];
      
      if (entry.isIntersecting && !isFetching && hasMore) {
        setPage((prev) => prev + 1);
      }
    },
    [isFetching, hasMore]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "200px",
      threshold: 0,
    });

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [handleObserver]);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Infinite Scroll</h2>

      {images.map((img) => (
        <div key={img.id} style={{ textAlign: "center", marginBottom: 20 }}>
          <img src={img.download_url} alt={img.author} height="300" />
        </div>
      ))}

      {hasMore && (
        <div ref={loaderRef} style={{ textAlign: "center", padding: 20 }}>
          {isFetching ? "Loading..." : "Scroll to load more"}
        </div>
      )}
    </div>
  );
};

export default IntersectionObserverComponent;