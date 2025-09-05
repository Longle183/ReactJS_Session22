import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function BasicExample() {
  return (
  <div style={{display:"flex"}}>
      <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src="https://www.phucanh.vn/media/news/1211_MacBookAirmivMacBookPro2018imnotonnskhcbit-4.jpg" />
      <Card.Body>
        <Card.Title>Macbook Air 2018</Card.Title>
        <Card.Text>
          The reason I am selling the machine is because it is too much power
          for what I need
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <span>30.000.000đ</span>
      </Card.Body>
    </Card>
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src="https://cdn.tgdd.vn/Products/Images/44/201560/apple-macbook-air-mre82sa-a-i5-8gb-128gb-2018-1-2.jpg" />
      <Card.Body>
        <Card.Title>Macbook Air 2018</Card.Title>
        <Card.Text>
          The reason I am selling the machine is because it is too much power
          for what I need
        </Card.Text>
        <Button variant="primary">Xem chi tiết</Button>
        <span>30.000.000đ</span>
      </Card.Body>
    </Card>
  </div>



  );
}

export default BasicExample;
