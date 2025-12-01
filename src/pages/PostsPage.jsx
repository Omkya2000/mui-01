import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/postsSlice";
import { Typography } from "@mui/material";

export default function PostsPage() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "loading") return <Typography>Loading...</Typography>;
  if (status === "failed") return <Typography>Something went wrong</Typography>;

  return data.map((p) => <Typography key={p.id}>{p.title}</Typography>);
}
