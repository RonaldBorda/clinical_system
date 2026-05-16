const profile = async (req, res) => {

    res.json({
      message: "Perfil del usuario",
      user: req.user,
    });
  };
  
  const adminPanel = async (req, res) => {
  
    res.json({
      message: "Bienvenido administrador",
    });
  };
  
  module.exports = {
    profile,
    adminPanel,
  };