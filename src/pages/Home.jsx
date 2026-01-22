import React from "react";
import BgGif from "../images/bg.gif";

const Home = () => {
  return (
    <>
      <style>{`

        .page_404 {
          background: #fff;
        }

        .four_zero_four_bg {
          background-image: url("/bg.gif");
          height: 505px;
          background-position: center;
          background-repeat: no-repeat;
          margin-left: 100px;
        }

        .four_zero_four_bg h1 {
          font-size: 30px;
          margin-top: 15px;
        }

        .contant_box_404 {
          margin-top: -50px;
          margin-left: 100px;
        }

        .link_404 {
          color: #fff !important;
          background: #39ac31;
          display: inline-block;
          text-decoration: none;
          border-radius: 5px;
        }
        .h2,.h3{
        margin-top: -70px;
        }
      `}</style>

      <section className="page_404">
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <div className="col-sm-10 col-sm-offset-1 text-center">
              <div
                className="four_zero_four_bg"
                style={{
                  backgroundImage: `url(${BgGif})`,
                }}
              >
                <h1 className="text-center">CHÀO MỪNG ĐẾN VỚI VUA CỜ</h1>
              </div>

              <div className="contant_box_404">
                <h3 className="h2">Vui lòng chọn trò chơi ở thanh bên trái</h3>
                <p>Chúc các bạn chơi game vui vẻ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Home;
