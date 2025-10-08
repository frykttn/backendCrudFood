import { Router } from "express";
/*
 PATH
 DELETE
 */

const router = Router()

router.route('/').get((req,res)=>{
    console.log('desde el controlador de prueba')
})

export default router