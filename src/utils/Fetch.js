const GetData = async (url) => {
  try {
    const server = import.meta.env.VITE_SERVER;
    const authToken = localStorage.getItem("authorization");

    const res = await fetch(`${server}${url}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${authToken}`,
      },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error);
    return data;
  } catch (error) {
    console.log(error);
    return { error: error?.message || "You are not Logged in" };
  }
};

const PostData = async (url, reqData, headers={}) => {
  try {
    const server = import.meta.env.VITE_SERVER;
    const authToken = localStorage.getItem("authorization");
    if (!authToken) throw new Error("You are not Logged in");

    const res = await fetch(`${server}${url}`, {
      method: "POST",
      headers: {
        ...headers,
        authorization: `Bearer ${authToken}`,
      },
      body: reqData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error);
    return data;
  } catch (error) {
    console.log(error);
    return { error: error?.message || "You are not Logged in" };
  }
};

const DelData = async (url, headers={"Content-Type":"application/json"}) => {
  try {
    const server = import.meta.env.VITE_SERVER;
    const authToken = localStorage.getItem("authorization");
    if (!authToken) throw new Error("You are not Logged in");

    const res = await fetch(`${server}${url}`, {
      method: "DELETE",
      headers: {
        ...headers,
        authorization: `Bearer ${authToken}`,
      }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error);
    return data;
  } catch (error) {
    console.log(error);
    return { error: error?.message || "You are not Logged in" };
  }
};



export { GetData, PostData , DelData};
