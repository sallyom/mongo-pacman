// MongoDB initialization script
// Creates the pacman user with readWrite access to the pacman database
// Mount this file to /docker-entrypoint-initdb.d/ when starting MongoDB

db = db.getSiblingDB("pacman");
db.createUser({
  user: "pacman",
  pwd: "pacman",
  roles: [{ role: "readWrite", db: "pacman" }]
});
