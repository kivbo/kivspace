declare module "*.toml" {
  const data: {
    songs: { title: string; artist: string; url: string }[];
  };
  export default data;
}