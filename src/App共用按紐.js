import { css } from "@emotion/react";
import { useState } from "react";
import styled from "@emotion/styled";


const Container = styled.div`
  height: 100vh;
  background:linear-gradient(135deg, #17aba6, #c0eeff);
  display: flex;
  align-items: center;
  justify-content: center;
`;


const Card = styled.div`
  min-width: 360px;
  padding: 30px 25px;
  background-color: #f1edec;
  border-radius: 25px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
  border: 3px solid #410020;
`;

const Title = styled.h1`
  color: #333;
  font-size: 24px;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  color: #666;
  font-size: 16px;
  margin-bottom: 20px;
`;

const Content = styled.div`
  background-color: #ffffff;
  padding: 15px;
  border-radius: 15px;
  margin-bottom: 20px;
  color: #555;
`;

const ButtonGroup = styled.div`
  
`;

const ButtonDefault = css`
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 16px;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
    opacity: 0.9;
  }
`;


  const PrevButton = styled.button`
    ${ButtonDefault}
    background-color: #ffbafc;
  `;

  const NextButton = styled.button`
    ${ButtonDefault}
    background-color: #69c8ff;
  `;
function App() {
  const students = [
    { name: "林尹筑", id: "C113156120" },
    { name: "謝小明", id: "C113156630" },
    { name: "控小狗", id: "C113156830" },
  ];

  const [index, setIndex] = useState(0);
  const prevStudent =() => {
    setIndex((prev) => (prev ===0? students.length - 1 : prev - 1));
  };
  const nextStudent =() => {
    setIndex((prev) => (prev === students.length - 1 ? 0 : prev + 1));
  }
  return (
    <Container>
      <Card>
        <Title>ฅ 卡片練習 ฅ</Title>
        <Subtitle>點擊切換學生資料</Subtitle>
        <Content>
          <p>
            學生姓名：{students[index].name}
          </p>
          <p>
            學號：{students[index].id}
          </p>
        </Content>
        <ButtonGroup>
          <PrevButton onClick={prevStudent}>上一筆</PrevButton>
          <NextButton onClick={nextStudent}>下一筆</NextButton>
        </ButtonGroup>
      </Card>
    </Container>
  );
}

export default App;
