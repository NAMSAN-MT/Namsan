import useNavigate from '@Hooks/useNavigate';

const useSecondSection = () => {
  const { handleNavigate } = useNavigate();

  const handleNavigateTo = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    void handleNavigate('introduce');
  };

  return {
    handleNavigateTo,
  };
};

export default useSecondSection;
