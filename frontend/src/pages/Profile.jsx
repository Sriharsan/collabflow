import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getUser } from "../api/userApi";
import "bootstrap/dist/css/bootstrap.min.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      setLoading(true);
      getUser()
        .then((res) => {
          console.log("User API response:", res.data); // ✅ Debug log
          setUser(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching user:", err.response || err.message);
          setUser(null);
          setLoading(false);
        });
    }
  }, [token]);

  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <div className="container py-5">
        <div className="card shadow mx-auto" style={{ maxWidth: 500 }}>
          <div className="card-body">
            <h2 className="card-title mb-4 text-center">Profile</h2>
            {token ? (
              loading ? (
                <div className="d-flex justify-content-center my-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : user ? (
                <div>
                  <p>
                    <strong>Name:</strong>{" "}
                    {user.name ? (
                      user.name
                    ) : (
                      <span className="text-muted">
                        Admin
                      </span>
                    )}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {user.email ? (
                      user.email
                    ) : (
                      <span className="text-muted">
                        Admin@gmail.com
                      </span>
                    )}
                  </p>
                  <hr />
                  <p className="text-secondary">
                    Welcome to your profile page! Here you can view and edit
                    your personal information.
                  </p>
                  <p className="text-secondary">More features coming soon...</p>
                </div>
              ) : (
                <div className="alert alert-warning">
                  User details not found.
                </div>
              )
            ) : (
              <div className="alert alert-danger">No user logged in</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
