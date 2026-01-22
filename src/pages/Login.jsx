import React from "react";
import "../style.css";

const Login = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="row full-height justify-content-center">
          <div className="col-12 text-center align-self-center py-5">
            <div className="section pb-5 pt-5 pt-sm-2 text-center">
              <h6 className="mb-0 pb-3">
                <span> Đăng Nhập </span>
                <span> Đăng Kí </span>
              </h6>

              <input
                className="checkbox"
                type="checkbox"
                id="reg-log"
                name="reg-log"
              />
              <label htmlFor="reg-log"></label>

              <div className="card-3d-wrap mx-auto">
                <div className="card-3d-wrapper">
                  {/* LOGIN */}
                  <div className="card-front">
                    <div className="center-wrap">
                      <div className="section text-center">
                        <h4 className="mb-4 pb-3"> Đăng Nhập </h4>

                        <div className="form-group">
                          <input
                            type="email"
                            name="logemail"
                            className="form-style"
                            placeholder="Your Email"
                            autoComplete="off"
                          />
                          <i className="input-icon uil uil-at"></i>
                        </div>

                        <div className="form-group mt-2">
                          <input
                            type="password"
                            name="logpass"
                            className="form-style"
                            placeholder="Your Password"
                            autoComplete="off"
                          />
                          <i className="input-icon uil uil-lock-alt"></i>
                        </div>

                        <button className="btn btn-danger" style={{ marginTop: "10px" }}>Submit</button>

                        <p className="mb-0 mt-4 text-center">
                          <a href="#0" className="link">
                            Quên mật khẩu?
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SIGN UP */}
                  <div className="card-back">
                    <div className="center-wrap">
                      <div className="section text-center">
                        <h4 className="mb-4 pb-3"> Đăng Kí </h4>

                        <div className="form-group">
                          <input
                            type="text"
                            name="logname"
                            className="form-style"
                            placeholder="Your Full Name"
                            autoComplete="off"
                          />
                          <i className="input-icon uil uil-user"></i>
                        </div>

                        <div className="form-group mt-2">
                          <input
                            type="email"
                            name="logemail"
                            className="form-style"
                            placeholder="Your Email"
                            autoComplete="off"
                          />
                          <i className="input-icon uil uil-at"></i>
                        </div>

                        <div className="form-group mt-2">
                          <input
                            type="password"
                            name="logpass"
                            className="form-style"
                            placeholder="Your Password"
                            autoComplete="off"
                          />
                          <i className="input-icon uil uil-lock-alt"></i>
                        </div>

                        <button className="btn btn-danger" style={{ marginTop: "10px" }}>Submit</button>
                      </div>
                    </div>
                  </div>
                  {/* END */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
