db = db.getSiblingDB('pacman');
db.createUser({
  user: "pacman",
  pwd: "pacman",
  roles: [ { role: "readWrite", db: "pacman" } ]
});
