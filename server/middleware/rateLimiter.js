import rateLimit from 'express-rate-limit';

export const aiDraftLimiter = rateLimit({
  windowMs: 60 * 1000,        
  limit: 10,                  
  standardHeaders: 'draft-7', 
  legacyHeaders: false,      
  message: {
    message: 'Trop de requêtes. Réessayez dans une minute.'
  }
});