import styled from "styled-components";

export const Logo = styled.img`
  width: 500px;
  height: 300px;
  border-radius: 10px;
`;

export const Wrapper = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const Card = styled.div`
  background: #030303;
  width: 550px;
  border-radius: 8px;
  padding: 20px;
  margin-top: 15px;
  border: 1px solid #4e4e4e;

  h2 {
    font-size: 22px;
    color: #cacaca;
    margin-bottom: 10px;
  }
`;

export const Templates = styled.div`
  width: 100%;
  height: 100px;
  background: #030303;
  border-radius: 8px;
  overflow-y: auto;
  display: flex;
  align-items: center;
  padding: 0 15px;
  margin-bottom: 30px;

  button {
    background: transparent;
    margin-right: 10px;
    border: 4px solid transparent;
    border-radius: 10%;

    &.selected {
      border-bottom-color: #7954ff;
    }

    img {
      width: 75px;
      height: 70px;

      &:hover {
        transform: scale(1.03);
      }
    }
  }
`;

export const Form = styled.form`
  input {
    width: 100%;
    height: 40px;
    border-radius: 8px;
    border: 1px solid #dbdbdb;
    padding: 0 15px;
    font-size: 14px;
    margin-bottom: 10px;
  }
`;

export const Button = styled.button`
  width: 100%;
  height: 40px;
  border-radius: 8px;
  background: #6e4ee2;
  color: #fff;
  font-weight: bold;
  transition: background 0.2s ease-in;
  font-size: 14px;
  border: 2px solid transparent;
  margin-top: 20px;

  &:hover {
    background: #5d42c2;
  }
`;
