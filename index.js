const express = require("express");
require("dotenv").config();
//import express from "express"
const app = express();

const github = {
  login: "shanmukhsingampalli",
  id: 172805921,
  node_id: "U_kgDOCkzPIQ",
  avatar_url: "https://avatars.githubusercontent.com/u/172805921?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/shanmukhsingampalli",
  html_url: "https://github.com/shanmukhsingampalli",
  followers_url: "https://api.github.com/users/shanmukhsingampalli/followers",
  following_url:
    "https://api.github.com/users/shanmukhsingampalli/following{/other_user}",
  gists_url: "https://api.github.com/users/shanmukhsingampalli/gists{/gist_id}",
  starred_url:
    "https://api.github.com/users/shanmukhsingampalli/starred{/owner}{/repo}",
  subscriptions_url:
    "https://api.github.com/users/shanmukhsingampalli/subscriptions",
  organizations_url: "https://api.github.com/users/shanmukhsingampalli/orgs",
  repos_url: "https://api.github.com/users/shanmukhsingampalli/repos",
  events_url:
    "https://api.github.com/users/shanmukhsingampalli/events{/privacy}",
  received_events_url:
    "https://api.github.com/users/shanmukhsingampalli/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: null,
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: null,
  twitter_username: null,
  public_repos: 22,
  public_gists: 0,
  followers: 1,
  following: 0,
  created_at: "2024-06-14T12:48:33Z",
  updated_at: "2025-11-12T05:12:08Z",
};
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("Welcome to Twitter");
});

app.get("/login", (req, res) => {
  res.send("<h1>Please Login</h1>");
});

app.get("/youtube", (req, res) => {
  res.send("<h2>Welcome to YouTube</h2>");
});
app.get("/github", (req, res) => {
  res.json(github);
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});
