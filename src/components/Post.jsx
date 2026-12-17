function Post({ title, body }) {
  const postStyle = {
    border: "1px solid #ccc",
    padding: "12px",
    marginBottom: "10px"
  };

  return (
    <article style={postStyle}>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

export default Post;